fn main() {
    let line = "9041,Ash Bay,Sat,yes,64,93";
    let parts: Vec<&str> = line.split(',').collect();
    println!("ticket number: {}", parts[0]);
    println!("features: {}, {}, {}", parts[2], parts[3], parts[4]);
    println!("boarded: {}", parts[5]);
}
