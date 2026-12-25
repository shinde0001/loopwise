fn main() {
    let crossings = 4;
    let mut total = 0;
    for crossing in 1..=crossings {
        let people = crossing * 30;
        total += people;
        println!("round {}: people {}, total {}", crossing, people, total);
    }
    println!("{} people in {} crossings", total, crossings);
}
