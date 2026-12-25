fn main() {
    let ferry = 7;
    let port = "Old Mill";
    let sign = format!("Ferry {} to {}", ferry, port);
    println!("{}", sign);
    println!("{}", sign.to_uppercase());
    println!("Signs: {}", sign.len());
}
