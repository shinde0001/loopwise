const LIMIT: u32 = 40;

fn main() {
    let wind = 35;
    if wind < LIMIT {
        let margin = LIMIT - wind;
        println!("Sailing, {} below the limit", margin);
    }
    report(wind);
}

fn report(speed: u32) {
    println!("Wind {} of {}", speed, LIMIT);
}
