use std::io;

fn main() {
    let mut hour = String::new();
    io::stdin().read_line(&mut hour).expect("could not read");
    let mut minute = String::new();
    io::stdin().read_line(&mut minute).expect("could not read");
    let mut crossing = String::new();
    io::stdin().read_line(&mut crossing).expect("could not read");

}
