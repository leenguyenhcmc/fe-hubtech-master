# Lotus project develop process convention

## Repository member role and permission

![](docs_img/member.png)

- Owner: có toàn quyền (thêm xóa project, add protected branch)
- Maintainer: có quyền approve merge request vô protected branch
- Developer: có quyền tạo branch mới, push code, tạo merge request vào protected branch
- Guest: có quyền xem

## Git flow

![](docs_img/git-flow.png)

- Protected branch gồm staging và master, **không được phép push code trực tiếp vào protected branch, phải tạo merge request**
- Tất cả tính năng và fixbug sau khi hoàn tất sẽ được merge vào staging branch
- **Chỉ có manager được phép approve merge request**
- **Chỉ được phép tạo merge request vào branch staging, không được merge vào master**

## Git naming

- Đặt tên branch theo format có prefix là feature/name-feature, hotfix/name-feature
- Commit message format là **action: object: description(optional)**, ví dụ

```html
add: landingpage header
remove: user schemas
modify: product column: add supplier, brand_id
```

## Commit process

- Checkout từ nhánh staging ra nhánh khác để làm việc, đặt tên nhánh theo format với prefix là (feature/, hotfix/)

```html
git checkout -b feature/wtf
```

- Sau khi hoàn tất feature hoặc đã fix xong bug, tạo merge request vô nhánh staging
- Lưu ý, trước khi tạo merge request, phải pull latest change từ nhánh staging về, sau đó rebase

```html
git checkout staging
git pull
git checkout feature/wtf
git rebase staging
git push
```

- Maintainer sẽ review code, nếu không có conflict thì feature sẽ được merge vào staging
