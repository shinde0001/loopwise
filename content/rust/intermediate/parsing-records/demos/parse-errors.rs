fn main() {
    for text in ["3", "two", "", "-1", " 4", "99999999999"] {
        let result: Result<u32, _> = text.parse();
        match result {
            Ok(n) => println!("{:?} -> {}", text, n),
            Err(e) => println!("{:?} -> error: {}", text, e),
        }
    }
}
