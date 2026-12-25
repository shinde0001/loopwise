fn main() {
    let ports = 3;
    let crossings = 2;
    for port in 1..=ports {
        print!("Port {}:", port);
        for crossing in 1..=crossings {
            let hour = 7 + port + (crossing - 1) * 3;
            print!(" {}:00", hour);
        }
        println!();
    }
}
