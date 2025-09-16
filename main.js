function calculateBMI() {
      const weight = parseFloat(document.getElementById('weight').value);
      const height = parseFloat(document.getElementById('height').value);
      const resultDiv = document.getElementById('result');

      if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        resultDiv.className = "result alert alert-danger mt-3";
        resultDiv.innerHTML = '⚠️ Please enter valid weight and height.';
        resultDiv.classList.remove("d-none");
        return;
      }

      const bmi = weight / (height * height);
      let category = '';

      if (bmi < 18.5) {
        category = 'Underweight';
        resultDiv.className = "result alert alert-warning mt-3";
      } else if (bmi < 25) {
        category = 'Normal weight';
        resultDiv.className = "result alert alert-success mt-3";
      } else if (bmi < 30) {
        category = 'Overweight';
        resultDiv.className = "result alert alert-warning mt-3";
      } else {
        category = 'Obese';
        resultDiv.className = "result alert alert-danger mt-3";
      }

      resultDiv.innerHTML = `💡 Your BMI is <strong>${bmi.toFixed(2)}</strong> <br> Category: <strong>${category}</strong>`;
      resultDiv.classList.remove("d-none");
    }