use std::collections::HashMap;

fn main() {
    let seats: Option<u32> = Some(120);
    let names: Vec<String> = vec![String::from("Swan")];
    let fare: Result<u32, String> = Ok(450);
    let mut piers: HashMap<String, u32> = HashMap::new();
    piers.insert(String::from("Ash Bay"), 2);
    println!("{:?} {:?} {:?} {}", seats, names, fare, piers.len());
}
