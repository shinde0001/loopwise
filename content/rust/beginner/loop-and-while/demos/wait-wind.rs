fn main() {
    let mut wind = 58;
    loop {
        println!("Wind {}: wait", wind);
        wind -= 4;
        if wind < 50 {
            break;
        }
    }
    println!("Wind {}: sail", wind);
}
