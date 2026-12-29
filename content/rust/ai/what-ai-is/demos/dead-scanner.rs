fn main() {
    let cut = 10;
    let booked = 0;
    let answer = if booked >= cut { "long" } else { "short" };
    println!("booked {}, the rule says: {}", booked, answer);
}
