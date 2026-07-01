// Call a API onloading employee details
// that list will be drop down value emplayee id text will be  employee name 
// Need add data - attribute
// Onchange option add p tag show the age in that p tag

$(document).ready(function () {
    $.ajax({
        url: "/employeeDeytails",
        method: "GEt",
        success: function (res) {
            res.forEach(emp => {
                let empAge = emp.age;
                let empValue = emp.value;
                let empName = emp.name;
                $("html").append('<select id="employdetails"><option age="empAge" value="empValue">empName</option></select>')
            });
        }, catch(err) {
            console.log(err);
        }
    });
    $("#employdetails").Onchange(function () {
        let age = $(this).find("option:selected").attr("age");
        $("html").find("select").after('<p>age</p>')
    });
});