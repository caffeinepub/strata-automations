import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Application = {
    id : Nat;
    timestamp : Int;
    name : Text;
    clinicName : Text;
    revenueRange : Text;
    city : Text;
    phone : Text;
    missedCalls : Nat;
    referralSource : ?Text;
  };

  module Application {
    public func compare(app1 : Application, app2 : Application) : Order.Order {
      Nat.compare(app1.id, app2.id);
    };
  };

  var nextId = 0;

  let applications = Map.empty<Nat, Application>();

  type Submission = {
    name : Text;
    clinicName : Text;
    revenueRange : Text;
    city : Text;
    phone : Text;
    missedCalls : Nat;
    referralSource : ?Text;
  };

  public shared ({ caller }) func submitApplication(submission : Submission) : async {
    caller : Principal;
    id : Nat;
    timestamp : Int;
  } {
    let id = nextId;
    nextId += 1;

    let application = {
      submission with
      id;
      timestamp = Time.now();
    };

    applications.add(id, application);

    {
      caller;
      id;
      timestamp = application.timestamp;
    };
  };

  public query ({ caller }) func getApplications() : async [Application] {
    applications.values().toArray().sort();
  };

  public query ({ caller }) func getApplication(id : Nat) : async Application {
    switch (applications.get(id)) {
      case (null) { Runtime.trap("Application not found") };
      case (?app) { app };
    };
  };
};
