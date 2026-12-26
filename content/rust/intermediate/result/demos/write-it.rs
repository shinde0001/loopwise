fn main() {
    let text = "35";
    let people: u32 = text.parse().unwrap();
    println!("{} people", people);
}
