fn main() {
    let wind = 35;
    let waves = 90;
    report(wind, waves);
}

fn report(wind: u32, waves: u32) {
    println!("Wind: {}", wind);
    println!("Waves: {} cm", waves);
}
