fn main() {
    let texts = ["120", "", "  95 ", "n/a"];
    for text in texts {
        let value: Option<i64> = text.trim().parse().ok();
        println!("{:?} -> {:?}", text, value);
    }
    println!("{:?}", "".parse::<i64>());
}
