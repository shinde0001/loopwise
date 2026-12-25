use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: u32 = line.trim().parse().unwrap();

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let waves: u32 = line.trim().parse().unwrap();

    if can_sail(wind, waves) {
        println!("Ferry sails");
    } else {
        println!("Ferry stays in port");
    }
}

fn can_sail(wind: u32, waves: u32) -> bool {
    wind < 40 && waves < 150
}
