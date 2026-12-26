fn main() {
    let mut total = 0;
    let add = |fare: u32| total += fare;
    add(450);
    add(250);
    println!("{}", total);
}
