import React from "react";

export default function Footer() {
  return (
    <div className="flex items-center justify-between p-10 bg-blue-gray-50">
      <div>
        <div>
          <h1 className="text-3xl">Делайте покупки на Market </h1>
          <h1 className="text-3xl">в приложении Yandex GO</h1>
        </div>
        <div className="flex items-center gap-5 pt-5 ">
          <img
            src="https://avatars.mds.yandex.net/get-marketcms/879900/img-58d7454d-7181-467c-8d49-9d05b42eb004.svg/orig"
            alt=""
          />
          <img
            src="https://avatars.mds.yandex.net/get-marketcms/944743/img-bbbfd2a5-2cde-49f2-a0a2-da823cfe6bc1.svg/orig"
            alt=""
          />
          <img
            src="https://avatars.mds.yandex.net/get-marketcms/1523779/img-c449a52c-9471-4d52-a39a-8982314fe6ee.svg/orig"
            alt=""
          />
          <img
            src="https://avatars.mds.yandex.net/get-marketcms/1534436/img-9c891cb6-576b-4706-ae63-497a72111d5d.svg/orig"
            alt=""
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl">Покупателям</h1>
        <p>Как выбрать товар</p>
        <p>Оплата и достовка</p>
        <p>Обратная связь</p>
        <p>О сервисе</p>
        <p>Возвраты</p>
      </div>

      <div className="pb-28 flex flex-col gap-2">
        <h1 className="text-2xl">Сотрудничество</h1>
        <p>Открыть пункт выдачи заказов</p>
      </div>
    </div>
  );
}
