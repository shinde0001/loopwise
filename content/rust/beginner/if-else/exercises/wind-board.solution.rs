use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: i32 = line.trim().parse().unwrap();

    println!("Wind: {} km/h", wind);
    if wind >= 50 {
        println!("Stay in port");
    } else {
        println!("Ferries sail");
    }
}
