fn main() {
    let crossings = 4;
    let mut total = 0;
    let mut crossing = 1;
    while crossing < crossings {
        let people = crossing * 30;
        total += people;
        println!("round: crossing {}, people {}, total {}", crossing, people, total);
        crossing += 1;
    }
    println!("{} people in {} crossings", total, crossings);
}
