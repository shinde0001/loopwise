fn main() {
    let mut fuel = 105;
    let mut crossings = 0;
    while fuel > 15 {
        fuel -= 15;
        crossings += 1;
    }
    println!("{} crossings, {} litres left", crossings, fuel);
}
