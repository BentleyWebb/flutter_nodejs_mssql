class Customer {
  int? customerid;
  String? customername;
}

class Individual {
  int? ssn;
  String? firstname;
  String? lastname;
  String? mail;
  String? phone;

  Individual({
    this.ssn,
    this.firstname,
    this.lastname,
    this.mail,
    this.phone
  });

  Individual.fromJson(Map<String, dynamic> json) {
    ssn = json['IndividualSSN'];
    firstname = json['FirstName'];
    lastname = json['LastName'];
    mail = json['IndividualMail'];
    phone = json['IndividualPhoneNumber'];
  }

  Map<String, dynamic> toJson() {
    final data = <String, dynamic>{};
    data['IndividualSSN'] = ssn;
    data['FirstName'] = firstname;
    data['LastName'] = lastname;
    data['IndividualMail'] = mail;
    data['IndividualPhoneNumber'] = phone;
    return data;
  }
}

class Company {
  String? companyid;
  String? name;
  String? sector;
  int? employees;
  int? projects;

  Company.fromJson(Map<String, dynamic> json) {
    companyid = json['TaxNo'];
    name = json['CompanyName'];
    sector = json['Sector'];
    employees = json['NumberOfEmployees'];
    projects = json['NumberOfProjects'];
  }

  Map<String, dynamic> toJson() {
    final data = <String, dynamic>{};
    data['TaxNo'] = companyid;
    data['CompanyName'] = name;
    data['Sector'] = sector;
    data['NumberOfEmployees'] = employees;
    data['NumberOfProjects'] = projects;
    return data;
  }
}