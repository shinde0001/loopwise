use std::collections::HashMap;

fn main() {
    let cars = vec![("Heron", "AB-12"), ("Swan", "KL-07"), ("Heron", "ZZ-99")];
    let mut decks: HashMap<&str, Vec<&str>> = HashMap::new();
    for (ferry, plate) in &cars {
        decks.entry(ferry).or_default().push(plate);
    }
    println!("{:?}", decks["Heron"]);
}
