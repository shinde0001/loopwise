fn main() {
    let wind = 35;
    {
        let wind = 60;
        println!("Inner wind: {}", wind);
    }
    println!("Outer wind: {}", wind);
}
