use std::collections::HashMap;

#[derive(Debug, Default)]
struct Totals {
    tickets: u32,
    cents: u32,
}

fn main() {
    let sales = vec![("Ash Bay", 450), ("Old Mill", 600), ("Ash Bay", 250)];
    let mut totals: HashMap<&str, Totals> = HashMap::new();
    for (port, fare) in &sales {
        let t = totals.entry(port).or_default();
        t.tickets += 1;
        t.cents += fare;
    }
    println!("{:?}", totals["Ash Bay"]);
    println!("{:?}", totals["Old Mill"]);
}
