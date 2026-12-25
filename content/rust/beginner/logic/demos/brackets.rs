fn main() {
    let wind = 60;
    let fog = false;
    let night = false;
    println!("{}", wind >= 50 || fog && night);
    println!("{}", (wind >= 50 || fog) && night);
}
