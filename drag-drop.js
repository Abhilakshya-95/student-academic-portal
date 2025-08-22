// Drag and Drop functionality for file uploads

document.addEventListener('DOMContentLoaded', function() {
    const dropArea = document.getElementById('drop-area');
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('file-list');
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
        dropArea.classList.add('highlight');
    }
    
    function unhighlight() {
        dropArea.classList.remove('highlight');
    }
    
    // Handle dropped files
    dropArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }
    
    // Handle selected files from file input
    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });
    
    function handleFiles(files) {
        fileList.innerHTML = ''; // Clear previous files
        
        if (files.length === 0) {
            return;
        }
        
        // Display file information
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            
            // Create file icon based on type
            const fileIcon = document.createElement('span');
            fileIcon.className = 'file-icon';
            fileIcon.textContent = getFileIcon(file.type);
            
            // Create file details
            const fileDetails = document.createElement('div');
            fileDetails.className = 'file-details';
            
            const fileName = document.createElement('div');
            fileName.className = 'file-name';
            fileName.textContent = file.name;
            
            const fileSize = document.createElement('div');
            fileSize.className = 'file-size';
            fileSize.textContent = formatFileSize(file.size);
            
            // Append elements
            fileDetails.appendChild(fileName);
            fileDetails.appendChild(fileSize);
            
            fileItem.appendChild(fileIcon);
            fileItem.appendChild(fileDetails);
            
            fileList.appendChild(fileItem);
        });
        
        // Here you would typically upload the files to a server
        // For demonstration, we're just displaying them
        console.log('Files ready for upload:', files);
    }
    
    // Helper function to get appropriate icon for file type
    function getFileIcon(fileType) {
        if (fileType.startsWith('image/')) {
            return '🖼️';
        } else if (fileType.startsWith('video/')) {
            return '🎬';
        } else if (fileType.startsWith('audio/')) {
            return '🎵';
        } else if (fileType.includes('pdf')) {
            return '📄';
        } else if (fileType.includes('word') || fileType.includes('document')) {
            return '📝';
        } else if (fileType.includes('excel') || fileType.includes('sheet')) {
            return '📊';
        } else if (fileType.includes('powerpoint') || fileType.includes('presentation')) {
            return '📊';
        } else if (fileType.includes('zip') || fileType.includes('compressed')) {
            return '🗜️';
        } else {
            return '📁';
        }
    }
    
    // Helper function to format file size
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
});