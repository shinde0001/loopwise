fn main() {
    let wind = 33;
    let late: Option<u32> = Some(12);
    if wind >= 40 {
        println!("stay in port");
    } else if wind >= 25 {
        println!("sail slowly");
    } else {
        println!("sail");
    }
    println!("{:?}", late);
}
