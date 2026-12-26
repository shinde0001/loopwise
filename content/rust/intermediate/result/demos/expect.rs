fn main() {
    let table = vec!["450", "600", "4S0"];
    for text in table {
        let cents: u32 = text.parse().expect("the fare table in the program has a broken fare");
        println!("{}", cents);
    }
}
