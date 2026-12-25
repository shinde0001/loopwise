fn main() {
    let line = "2  1";
    let parts: Vec<&str> = line.split(' ').collect();
    println!("{:?}", parts);
}
