        function generateMarksheet() {
            // Get input values
            const rollNumber = document.getElementById('rollNumber').value || '12345678';
            const name = document.getElementById('name').value || 'John Doe';
            const hindi = parseInt(document.getElementById('hindi').value) || 85;
            const english = parseInt(document.getElementById('english').value) || 92;
            const maths = parseInt(document.getElementById('maths').value) || 78;
            const science = parseInt(document.getElementById('science').value) || 88;
            const social = parseInt(document.getElementById('social').value) || 76;
            const computer = parseInt(document.getElementById('computer').value) || 90;
            
            // Calculate values
            const total = hindi + english + maths + science + social + computer;
            const percentage = (total / 600 * 100).toFixed(2);
            
            // Check if passed all subjects
            const isPass = hindi >= 35 && english >= 35 && maths >= 35 && 
                          science >= 35 && social >= 35 && computer >= 35;
            
            // Determine grade
            let grade;
            if (isPass) {
                if (percentage >= 90) grade = 'A+';
                else if (percentage >= 80) grade = 'A';
                else if (percentage >= 70) grade = 'B+';
                else if (percentage >= 60) grade = 'B';
                else if (percentage >= 50) grade = 'C';
                else if (percentage >= 40) grade = 'D';
                else grade = 'F';
            } else {
                grade = 'F';
            }
            
            // Update output values
            document.getElementById('outRollNo').textContent = rollNumber.padStart(8, '0');
            document.getElementById('outName').textContent = name;
            
            document.getElementById('outHindi').textContent = hindi;
            document.getElementById('outEnglish').textContent = english;
            document.getElementById('outMaths').textContent = maths;
            document.getElementById('outScience').textContent = science;
            document.getElementById('outSocial').textContent = social;
            document.getElementById('outComputer').textContent = computer;
            
            document.getElementById('statusHindi').textContent = hindi >= 35 ? 'Pass' : 'Fail';
            document.getElementById('statusEnglish').textContent = english >= 35 ? 'Pass' : 'Fail';
            document.getElementById('statusMaths').textContent = maths >= 35 ? 'Pass' : 'Fail';
            document.getElementById('statusScience').textContent = science >= 35 ? 'Pass' : 'Fail';
            document.getElementById('statusSocial').textContent = social >= 35 ? 'Pass' : 'Fail';
            document.getElementById('statusComputer').textContent = computer >= 35 ? 'Pass' : 'Fail';
            
            // Apply fail style if needed
            const applyFailStyle = (id, marks) => {
                if (marks < 35) {
                    document.getElementById(id).classList.add('subject-fail');
                } else {
                    document.getElementById(id).classList.remove('subject-fail');
                }
            };
            
            applyFailStyle('outHindi', hindi);
            applyFailStyle('outEnglish', english);
            applyFailStyle('outMaths', maths);
            applyFailStyle('outScience', science);
            applyFailStyle('outSocial', social);
            applyFailStyle('outComputer', computer);
            
            applyFailStyle('statusHindi', hindi);
            applyFailStyle('statusEnglish', english);
            applyFailStyle('statusMaths', maths);
            applyFailStyle('statusScience', science);
            applyFailStyle('statusSocial', social);
            applyFailStyle('statusComputer', computer);
            
            document.getElementById('totalMarks').textContent = total;
            document.getElementById('percentage').textContent = percentage;
            document.getElementById('grade').textContent = grade;
            
            const messageElement = document.getElementById('message');
            if (isPass) {
                messageElement.textContent = 'CONGRATULATIONS! YOU PASSED!';
                messageElement.className = 'message pass';
            } else {
                messageElement.textContent = 'SORRY! YOU FAILED!';
                messageElement.className = 'message fail';
            }
            
            // Show output section
            document.getElementById('outputSection').style.display = 'block';
        }
        
        // Initialize with sample values
        window.onload = generateMarksheet;
