fn main() {
    let boarded = [100, 41, 76, 100, 25, 93];
    let labels = [1, 0, 0, 1, 0, 0];
    let mut right = 0;
    for i in 0..boarded.len() {
        let guess = u8::from(boarded[i] >= 100);
        if guess == labels[i] {
            right += 1;
        }
    }
    println!("right: {} of {}", right, boarded.len());
}
