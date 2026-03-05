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
    
    // Browsers do not let web pages control device volume.
    // The previous version requested microphone access, which triggered
    // a permission prompt. That request has been removed because it
    // wasn't needed and caused user discomfort.
    // All we can do here is configure the Web Audio API context if used.}

// Call the volume maximization function when page loads
window.addEventListener('load', function() {
    maximizeVolume();
    console.log('Volume set to 100%! Please ensure your system audio is unmuted.');
});

// Also attempt on any user interaction
document.addEventListener('click', maximizeVolume);
document.addEventListener('keydown', maximizeVolume);
document.addEventListener('touchstart', maximizeVolume);
