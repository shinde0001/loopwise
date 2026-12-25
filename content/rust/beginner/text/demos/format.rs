fn main() {
    let port = "Stonehaven";
    let ferry = 4;
    let line = format!("Ferry {} to {}", ferry, port);
    println!("{}", line);
    println!("{} signs", line.len());
}
