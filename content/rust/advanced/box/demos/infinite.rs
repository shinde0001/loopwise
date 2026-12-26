struct Stop {
    name: String,
    next: Option<Stop>,
}

fn main() {
    let last = Stop { name: String::from("Old Mill"), next: None };
    println!("{}", last.name);
}
