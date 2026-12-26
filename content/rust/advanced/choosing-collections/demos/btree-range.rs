use std::collections::BTreeMap;

fn main() {
    let mut departures: BTreeMap<u32, &str> = BTreeMap::new();
    departures.insert(1400, "Swan");
    departures.insert(600, "Heron");
    departures.insert(900, "Wren");
    departures.insert(1100, "Egret");

    for (minute, ferry) in &departures {
        println!("{:>4} {}", minute, ferry);
    }
    println!("between 800 and 1200:");
    for (minute, ferry) in departures.range(800..=1200) {
        println!("{:>4} {}", minute, ferry);
    }
    println!("first: {:?}", departures.iter().next());
}
