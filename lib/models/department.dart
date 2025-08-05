class Department {
  int? departmentid;
  int? companyid;
  String? name;
  int? employees;
  String? phone;
  String? mail;

  Department({
    this.departmentid,
    this.companyid,
    this.name,
    this.employees,
    this.phone,
    this.mail,
  });

  Department.fromJson(Map<String, dynamic> json) {
    departmentid = json['DepartmentID'];
    companyid = json['D_CompanyID'];
    name = json['DeparmentName'];
    employees = json['WorkingEmployees'];
    mail = json['DepartmentMail'];
    phone = json['DepartmentPhoneNumber'];
  }

  Map<String, dynamic> toJson() {
    final data = <String, dynamic>{};
    data['DepartmentID'] = departmentid;
    data['D_CompanyID'] = companyid;
    data['DeparmentName'] = name;
    data['WorkingEmployees'] = employees;
    data['DepartmentMail'] = mail;
    data['DepartmentPhoneNumber'] = phone;
    return data;
  }
}