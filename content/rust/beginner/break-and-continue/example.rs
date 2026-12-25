fn main() {
    let ill_crew = 3;
    let storm_from = 5;
    for crossing in 1..=6 {
        if crossing == ill_crew {
            println!("Crossing {}: cancelled", crossing);
            continue;
        }
        if crossing == storm_from {
            println!("Storm: no more crossings");
            break;
        }
        println!("Crossing {} sails", crossing);
    }
}
