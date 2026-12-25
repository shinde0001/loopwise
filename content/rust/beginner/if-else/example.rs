fn main() {
    let wind = 42;
    println!("Wind: {} km/h", wind);
    if wind >= 50 {
        println!("Stay in port");
    } else if wind >= 30 {
        println!("Sail with care");
    } else {
        println!("Normal crossing");
    }
    println!("Board updated");
}
