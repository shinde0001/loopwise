fn main() {
    for wind in vec![12, 31, 52] {
        let text = match wind {
            w @ 0..=24 => format!("{}: calm", w),
            w @ 25..=39 => format!("{}: sail slowly", w),
            w => format!("{}: stay in port", w),
        };
        println!("{}", text);
    }
}
