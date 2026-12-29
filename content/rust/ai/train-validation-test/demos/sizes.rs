fn main() {
    let n = 10;
    let train = n * 70 / 100;
    let validation = n * 15 / 100;
    let test = n - train - validation;
    println!("train {}, validation {}, test {}", train, validation, test);
}
