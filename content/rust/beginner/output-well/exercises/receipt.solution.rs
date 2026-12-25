fn main() {
    let adult = 4.5;
    let child = 2.25;
    let bike = 1.0;
    let total = adult + child + bike;
    println!("{:<12}{:>8.2}", "Adult", adult);
    println!("{:<12}{:>8.2}", "Child", child);
    println!("{:<12}{:>8.2}", "Bike", bike);
    println!("{:<12}{:>8.2}", "Total", total);
}
