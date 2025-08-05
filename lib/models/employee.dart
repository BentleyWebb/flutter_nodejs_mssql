class Employee {
  String? ssn;
  String? companyid;
  String? departmentid;
  String? projectid;
  String? firstname;
  String? lastname;
  bool? issupervisor;
  String? mail;
  String? password;
  bool? isworking;

  Employee({
    this.ssn,
    this.companyid,
    this.departmentid,
    this.projectid,
    this.firstname,
    this.lastname,
    this.issupervisor,
    this.mail,
    this.password,
    this.isworking
  });

  Employee.fromJson(Map<String, dynamic> json) {
    ssn = json['EmployeeSSN'];
    companyid = json['Employee_CompanyID'];
    departmentid = json['Employee_DepartmentID'];
    projectid = json['Employee_ProjectID'];
    firstname = json['FirstName'];
    lastname = json['LastName'];
    issupervisor = json['IsSupervisor'];
    mail = json['EmployeeMail'];
    password = json['EmployeePassword'];
    isworking = json['IsWorking'];
  }

  Map<String, dynamic> toJson() {
    final data = <String, dynamic>{};
    data['EmployeeSSN'] = ssn;
    data['Employee_CompanyID'] = companyid;
    data['Employee_DepartmentID'] = departmentid;
    data['Employee_ProjectID'] = projectid;
    data['FirstName'] = firstname;
    data['LastName'] = lastname;
    data['IsSupervisor'] = issupervisor;
    data['EmployeeMail'] = mail;
    data['EmployeePassword'] = password;
    data['IsWorking'] = isworking;
    return data;
  }
}
