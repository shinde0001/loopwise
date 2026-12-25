fn main() {
    let wind = 42;
    let light = if wind >= 50 { "red" } else { "green" };
    println!("Pier light: {}", light);
    println!("Gate light: {}", light);
}
