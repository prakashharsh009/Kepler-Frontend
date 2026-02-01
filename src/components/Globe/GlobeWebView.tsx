import React, {useRef, useEffect} from 'react';
import {WebView} from 'react-native-webview';
import {View, StyleSheet} from 'react-native';

interface GlobeWebViewProps {
  teams: Array<{lat: number; lng: number; team: {id: string; name: string}}>;
  onMarkerClick: (teamId: string) => void;
}

const GlobeWebView: React.FC<GlobeWebViewProps> = ({teams, onMarkerClick}) => {
  const webViewRef = useRef<WebView>(null);

  useEffect(() => {
    if (webViewRef.current && teams.length > 0) {
      webViewRef.current.postMessage(
        JSON.stringify({
          type: 'UPDATE_TEAMS',
          teams: teams.map((t) => ({
            lat: t.lat,
            lng: t.lng,
            id: t.team.id,
            name: t.team.name,
          })),
        }),
      );
    }
  }, [teams]);

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === 'MARKER_CLICK' && data.teamId) {
        onMarkerClick(data.teamId);
      }
    } catch (e) {
      console.error('Error parsing message:', e);
    }
  };

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <script src="https://unpkg.com/three@0.160.0/build/three.min.js"></script>
  <script src="https://unpkg.com/three-globe@2.32.0/dist/three-globe.min.js"></script>
  <style>
    body { margin: 0; overflow: hidden; background: #000; }
    #globe { width: 100vw; height: 100vh; }
  </style>
</head>
<body>
  <div id="globe"></div>
  <script>
    let globe;
    let teams = [];

    let camera, renderer, scene;

    function initGlobe() {
      const container = document.getElementById('globe');
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      globe = new Globe();
      globe.globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
      globe.backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png');
      globe.showAtmosphere(true);
      globe.atmosphereColor('#ffffff');
      globe.atmosphereAltitude(0.15);
      
      scene.add(globe);
      camera.position.z = 300;

      function animate() {
        requestAnimationFrame(animate);
        if (globe) {
          globe.rotation.y += 0.001;
        }
        renderer.render(scene, camera);
      }
      animate();

      // Handle marker clicks
      globe.onPointClick((point) => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'MARKER_CLICK',
          teamId: point.id
        }));
      });
    }

    window.addEventListener('message', (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'UPDATE_TEAMS' && globe) {
          teams = data.teams;
          const pointsData = teams.map(t => ({
            lat: t.lat,
            lng: t.lng,
            id: t.id,
            name: t.name
          }));
          globe.pointsData(pointsData);
          globe.pointLat('lat');
          globe.pointLng('lng');
          globe.pointColor(() => '#ff6b6b');
          globe.pointRadius(0.5);
          globe.pointResolution(8);
          globe.pointLabel(d => d.name);
        }
      } catch (e) {
        console.error('Error handling message:', e);
      }
    });

    window.addEventListener('resize', () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    });

    initGlobe();
  </script>
</body>
</html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{html: htmlContent}}
        style={styles.webview}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  webview: {
    flex: 1,
  },
});

export default GlobeWebView;
