import Time "mo:core/Time";
import List "mo:core/List";
import Principal "mo:core/Principal";

actor {
  type Submission = {
    name : Text;
    phone : Text;
    email : Text;
    serviceType : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let submissions = List.empty<Submission>();
  let admin : Principal = Principal.fromText("rdmx6-jaaaa-aaaaa-aaadq-cai");

  public shared ({ caller }) func submitQuote(
    name : Text,
    phone : Text,
    email : Text,
    serviceType : Text,
    message : Text,
  ) : async () {
    let submission : Submission = {
      name;
      phone;
      email;
      serviceType;
      message;
      timestamp = Time.now();
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    assert caller == admin;
    submissions.toArray();
  };
};
