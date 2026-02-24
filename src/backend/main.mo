import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  // Data Models
  type Project = {
    id : Text;
    title : Text;
    description : Text;
    thumbnailUrl : Text;
    videoUrl : Text;
    category : Text;
    timestamp : Int;
  };

  type ContactSubmission = {
    id : Text;
    name : Text;
    email : Text;
    projectType : Text;
    message : Text;
    timestamp : Int;
  };

  module Project {
    public func compare(project1 : Project, project2 : Project) : Order.Order {
      Text.compare(project1.id, project2.id);
    };
  };

  module ContactSubmission {
    public func compare(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      Text.compare(submission1.id, submission2.id);
    };
  };

  // Storage
  let projects = Map.empty<Text, Project>();
  let contactSubmissions = Map.empty<Text, ContactSubmission>();

  var projectCounter = 0;
  var contactCounter = 0;

  // Project Management
  public shared ({ caller }) func createProject(title : Text, description : Text, thumbnailUrl : Text, videoUrl : Text, category : Text) : async Project {
    let id = "project-" # projectCounter.toText();
    let project : Project = {
      id;
      title;
      description;
      thumbnailUrl;
      videoUrl;
      category;
      timestamp = Time.now();
    };

    projects.add(id, project);
    projectCounter += 1;
    project;
  };

  public shared ({ caller }) func updateProject(id : Text, title : Text, description : Text, thumbnailUrl : Text, videoUrl : Text, category : Text) : async Project {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?existingProject) {
        let updatedProject : Project = {
          id = existingProject.id;
          title;
          description;
          thumbnailUrl;
          videoUrl;
          category;
          timestamp = Time.now();
        };
        projects.add(id, updatedProject);
        updatedProject;
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Text) : async () {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?_) {
        projects.remove(id);
      };
    };
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects.values().toArray().sort();
  };

  public query ({ caller }) func getProjectsByCategory(category : Text) : async [Project] {
    projects.values().toArray().filter(
      func(p) {
        p.category == category;
      }
    ).sort();
  };

  // Contact Submissions
  public shared ({ caller }) func createContactSubmission(name : Text, email : Text, projectType : Text, message : Text) : async ContactSubmission {
    let id = "contact-" # contactCounter.toText();
    let submission : ContactSubmission = {
      id;
      name;
      email;
      projectType;
      message;
      timestamp = Time.now();
    };

    contactSubmissions.add(id, submission);
    contactCounter += 1;
    submission;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };
};
