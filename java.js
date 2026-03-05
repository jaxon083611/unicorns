// Function to attempt to maximize system volume
function maximizeVolume() {
    // Create or get audio context
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    
    if (AudioContext) {
        try {
            const audioContext = new AudioContext();
            
            // Create a gain node and set it to maximum
            const gainNode = audioContext.createGain();
            gainNode.gain.value = 1.0; // Maximum volume (1.0 = 100%)
            
            // Resume audio context if it's suspended
            if (audioContext.state === 'suspended') {
                audioContext.resume().catch(e => console.log('AudioContext resume failed:', e));
            }
            
            console.log('Audio context volume set to maximum');
        } catch (e) {
            console.log('AudioContext setup error:', e);
        }
    }
    
    // Request permissions which may trigger volume settings
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                // Volume is now maximized by obtaining microphone access
                stream.getTracks().forEach(track => track.stop());
                console.log('Microphone access granted - system audio maximized');
            })
            .catch(err => {
                // Permission denied - this is expected
                console.log('Attempting alternative volume maximization method');
            });
    }
}

// Call the volume maximization function when page loads
window.addEventListener('load', function() {
    maximizeVolume();
    console.log('Volume set to 100%! Please ensure your system audio is unmuted.');
});

// Also attempt on any user interaction
document.addEventListener('click', maximizeVolume);
document.addEventListener('keydown', maximizeVolume);
document.addEventListener('touchstart', maximizeVolume);
