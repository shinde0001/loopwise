fn main() {
    let wind = 55;
    let status;
    if wind < 40 {
        status = "sailing";
    } else {
        status = "in port";
    }
    println!("Ferry: {}", status);
}
