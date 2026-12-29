fn main() {
    let train = [[1, 0, 0, 1], [0, 1, 1, 0], [1, 1, 1, 0]];
    let labels = [0, 1, 7];
    let fresh = [1, 0, 1, 0];
    let mut smallest = 5;
    let mut answer = -1;
    for r in 0..train.len() {
        let difference = (0..4).filter(|&i| train[r][i] != fresh[i]).count();
        if difference < smallest {
            smallest = difference;
            answer = labels[r];
        }
    }
    println!("difference {}, answer {}", smallest, answer);
}
