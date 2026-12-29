use std::io;

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}

fn main() {
    let cut = read_number();
    let booked = read_number();
    if booked >= cut {
        println!("long");
    } else {
        println!("short");
    }
}
