fn main() {
    let mut tank = 900;
    let per_crossing = 140;
    tank -= per_crossing;
    println!("After crossing 1: {}", tank);
    tank -= per_crossing;
    println!("After crossing 2: {}", tank);
    tank += 300;
    println!("After refuel: {}", tank);
    tank -= per_crossing;
    println!("After crossing 3: {}", tank);
}
