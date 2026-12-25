fn main() {
    for crossing in 1..=5 {
        if crossing == 3 {
            break;
        }
        println!("Crossing {} sails", crossing);
    }
    println!("Day over");
}
