// Array para almacenar las mascotas
let pets = [];
let editingPetIndex = null;

// Elementos del DOM
const petForm = document.getElementById('petForm');
const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');
const petCards = document.getElementById('petCards');

// Validaciones
const validators = {
    // Validar que la URL sea una imagen
    isValidImageUrl: (url) => {
        const imageRegex = /\.(jpg|jpeg|png|gif)$/i;
        return imageRegex.test(url);
    },

    // Validar que la fecha no sea futura
    isValidDate: (date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        return selectedDate <= today;
    },

    // Validar el código de mascota (3 letras seguidas de 3 números)
    isValidPetCode: (code) => {
        const codeRegex = /^[A-Z]{3}[0-9]{3}$/;
        return codeRegex.test(code);
    },

    // Validar que el precio sea positivo
    isValidPrice: (price) => {
        return price > 0;
    }
};

// Función para mostrar errores
function showError(inputElement, message) {
    // Eliminar error anterior si existe
    const existingError = inputElement.parentElement.querySelector('.error');
    if (existingError) {
        existingError.remove();
    }

    // Crear y mostrar nuevo mensaje de error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    inputElement.classList.add('error-input');
    inputElement.parentElement.appendChild(errorDiv);
}

// Función para limpiar errores
function clearError(inputElement) {
    const error = inputElement.parentElement.querySelector('.error');
    if (error) {
        error.remove();
    }
    inputElement.classList.remove('error-input');
}

// Función para validar el formulario
function validateForm(formData) {
    let isValid = true;
    const inputs = {
        name: document.getElementById('name'),
        imageUrl: document.getElementById('imageUrl'),
        birthDate: document.getElementById('birthDate'),
        price: document.getElementById('price'),
        code: document.getElementById('code')
    };

    // Limpiar errores anteriores
    Object.values(inputs).forEach(input => clearError(input));

    // Validar URL de imagen
    if (!validators.isValidImageUrl(formData.imageUrl)) {
        showError(inputs.imageUrl, 'La URL debe ser una imagen válida (.jpg, .jpeg, .png, .gif)');
        isValid = false;
    }

    // Validar fecha de nacimiento
    if (!validators.isValidDate(formData.birthDate)) {
        showError(inputs.birthDate, 'La fecha no puede ser futura');
        isValid = false;
    }

    // Validar precio
    if (!validators.isValidPrice(formData.price)) {
        showError(inputs.price, 'El precio debe ser mayor que 0');
        isValid = false;
    }

    // Validar código de mascota
    if (!validators.isValidPetCode(formData.code)) {
        showError(inputs.code, 'El código debe tener 3 letras seguidas de 3 números (ej: CAT123)');
        isValid = false;
    }

    // Validar que el código no esté duplicado (excepto cuando se está editando)
    const codeExists = pets.some((pet, index) => 
        pet.code === formData.code && index !== editingPetIndex
    );
    if (codeExists) {
        showError(inputs.code, 'Este código ya existe');
        isValid = false;
    }

    return isValid;
}

// Función para crear una mascota
function createPet(formData) {
    if (!validateForm(formData)) return false;

    const pet = {
        name: formData.name,
        description: formData.description,
        imageUrl: formData.imageUrl,
        birthDate: formData.birthDate,
        price: parseFloat(formData.price),
        code: formData.code.toUpperCase()
    };

    pets.push(pet);
    renderPets();
    petForm.reset();
    return true;
}

// Función para actualizar una mascota
function updatePet(formData) {
    if (!validateForm(formData)) return false;

    pets[editingPetIndex] = {
        name: formData.name,
        description: formData.description,
        imageUrl: formData.imageUrl,
        birthDate: formData.birthDate,
        price: parseFloat(formData.price),
        code: formData.code.toUpperCase()
    };

    editingPetIndex = null;
    submitBtn.style.display = 'block';
    updateBtn.style.display = 'none';
    renderPets();
    petForm.reset();
    return true;
}

// Función para eliminar una mascota
function deletePet(index) {
    if (confirm('¿Estás seguro de que deseas eliminar esta mascota?')) {
        pets.splice(index, 1);
        renderPets();
    }
}

// Función para editar una mascota
function editPet(index) {
    const pet = pets[index];
    editingPetIndex = index;

    // Rellenar el formulario con los datos de la mascota
    document.getElementById('name').value = pet.name;
    document.getElementById('description').value = pet.description;
    document.getElementById('imageUrl').value = pet.imageUrl;
    document.getElementById('birthDate').value = pet.birthDate;
    document.getElementById('price').value = pet.price;
    document.getElementById('code').value = pet.code;

    // Cambiar botones
    submitBtn.style.display = 'none';
    updateBtn.style.display = 'block';
}

// Función para renderizar la lista de mascotas
function renderPets() {
    petCards.innerHTML = '';

    pets.forEach((pet, index) => {
        const card = document.createElement('div');
        card.className = 'pet-card';

        card.innerHTML = `
            <img src="${pet.imageUrl}" alt="${pet.name}" class="pet-image" onerror="this.src='https://via.placeholder.com/300x200?text=Imagen+no+disponible'">
            <div class="pet-info">
                <h3>${pet.name}</h3>
                <p>${pet.description}</p>
                <p>Fecha de nacimiento: ${new Date(pet.birthDate).toLocaleDateString()}</p>
                <p>Precio: €${pet.price.toFixed(2)}</p>
                <p>Código: ${pet.code}</p>
            </div>
            <div class="pet-actions">
                <button class="edit-btn" onclick="editPet(${index})">Editar</button>
                <button class="delete-btn" onclick="deletePet(${index})">Eliminar</button>
            </div>
        `;

        petCards.appendChild(card);
    });
}

// Event Listeners
petForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value.trim(),
        description: document.getElementById('description').value.trim(),
        imageUrl: document.getElementById('imageUrl').value.trim(),
        birthDate: document.getElementById('birthDate').value,
        price: document.getElementById('price').value,
        code: document.getElementById('code').value.trim()
    };
    createPet(formData);
});

updateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value.trim(),
        description: document.getElementById('description').value.trim(),
        imageUrl: document.getElementById('imageUrl').value.trim(),
        birthDate: document.getElementById('birthDate').value,
        price: document.getElementById('price').value,
        code: document.getElementById('code').value.trim()
    };
    updatePet(formData);
});