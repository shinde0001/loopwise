fn main() {
    let wind = 42;
    let light = if wind >= 50 {
        "red"
    } else if wind >= 30 {
        "yellow"
    } else {
        "green"
    };
    println!("Light: {}", light);
}
