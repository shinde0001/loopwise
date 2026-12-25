fn main() {
    let kinds = vec!["adult", "Adult", "chlid"];
    for kind in &kinds {
        if *kind == "adult" {
            println!("{}: 450", kind);
        } else if *kind == "child" {
            println!("{}: 250", kind);
        } else {
            println!("{}: ???", kind);
        }
    }
}
