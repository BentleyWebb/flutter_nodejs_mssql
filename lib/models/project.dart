class Project {
  int? projectid;
  int? companyid;
  String? name;
  String? deadline;

  Project({
    this.projectid,
    this.companyid,
    this.name,
    this.deadline,
  });

  Project.fromJson(Map<String, dynamic> json) {
    projectid = json['ProjectID'];
    companyid = json['P_CompanyID'];
    name = json['ProjectName'];
    deadline = json['ProjectDeadline'];
  }

  Map<String, dynamic> toJson() {
    final data = <String, dynamic>{};
    data['ProjectID'] = projectid;
    data['P_CompanyID'] = companyid;
    data['ProjectName'] = name;
    data['ProjectDeadline'] = deadline;
    return data;
  }
}