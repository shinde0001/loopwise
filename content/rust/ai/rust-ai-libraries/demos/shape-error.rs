fn matmul_shape(a: (usize, usize), b: (usize, usize)) -> Result<(usize, usize), String> {
    if a.1 != b.0 {
        return Err(format!("shapes do not fit: {} columns against {} rows", a.1, b.0));
    }
    Ok((a.0, b.1))
}

fn main() {
    println!("{:?}", matmul_shape((1, 2), (2, 3)));
    println!("{:?}", matmul_shape((1, 2), (1, 1)));
}
